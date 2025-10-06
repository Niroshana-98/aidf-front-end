import { Skeleton } from "@/components/ui/skeleton";

const LoadingSkeleton = () => (
  <div className="min-h-screen bg-white animate-in fade-in duration-500">
    <div className="max-w-7xl mx-auto px-6 lg:px-20 py-6">
      <div className="mb-6">
        <Skeleton className="h-10 w-32 rounded-lg bg-gray-200" />
      </div>
      
      <div className="grid grid-cols-4 gap-2 h-[480px] rounded-xl overflow-hidden mb-8">
        <Skeleton className="col-span-2 row-span-2 bg-gray-200" />
        <Skeleton className="bg-gray-200" />
        <Skeleton className="bg-gray-200" />
        <Skeleton className="bg-gray-200" />
        <Skeleton className="bg-gray-200" />
      </div>

      <div className="grid lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          <Skeleton className="h-40 bg-gray-200 rounded-xl" />
          <Skeleton className="h-60 bg-gray-200 rounded-xl" />
          <Skeleton className="h-80 bg-gray-200 rounded-xl" />
        </div>
        <div className="lg:col-span-1">
          <Skeleton className="h-96 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  </div>
);

export default LoadingSkeleton;