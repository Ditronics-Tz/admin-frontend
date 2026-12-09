import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { rideService } from '@/features/rides/services/ride.service'
import { RideRows } from '@/features/rides/components/RideRows'
import { Pagination, PromoSkeleton, Empty } from '@/features/promotions/components/shared'
import { QueryError } from '@/components/feedback/QueryError'

export function DriverRidesTab({ driverId }: { driverId: string }) {
  const [offset, setOffset] = useState(0)
  const query = useQuery({
    queryKey: ['rides', { driver: driverId, limit: 20, offset }],
    queryFn: () => rideService.list({ driver: driverId, limit: 20, offset }),
    retry: false,
  })

  return (
    <section className="space-y-4 rounded-xl border bg-white p-5">
      <h2 className="font-semibold">Driver ride history</h2>
      {query.isPending ? (
        <PromoSkeleton />
      ) : query.isError ? (
        <QueryError error={query.error} retry={() => void query.refetch()} />
      ) : query.data.rides.length ? (
        <>
          <RideRows rides={query.data.rides} />
          <Pagination
            total={query.data.total}
            limit={20}
            offset={offset}
            onChange={setOffset}
          />
        </>
      ) : (
        <Empty message="No rides recorded for this driver yet." />
      )}
    </section>
  )
}
