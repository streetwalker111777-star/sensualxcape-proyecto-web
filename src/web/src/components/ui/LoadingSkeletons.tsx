export function SkeletonList({ count = 3 }: { count?: number }) {
    return (
        <div className="space-y-4">
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="flex flex-col sm:flex-row gap-4 p-6 border rounded-xl border-[var(--line)] bg-[var(--surface)] animate-pulse"
                >
                    {/* Avatar / Img Skeleton */}
                    <div className="w-16 h-16 rounded-full bg-[var(--line)] shrink-0" />

                    {/* Content Skeletons */}
                    <div className="flex-1 space-y-3 py-1">
                        <div className="w-1/3 h-4 rounded bg-[var(--line)]" />
                        <div className="w-2/3 h-3 rounded bg-[var(--line)]/50" />
                        <div className="w-1/4 h-3 rounded bg-[var(--line)]/50" />
                    </div>

                    {/* Action Button Skeleton */}
                    <div className="w-full sm:w-24 h-10 rounded-lg bg-[var(--line)] shrink-0 self-center" />
                </div>
            ))}
        </div>
    );
}

export function SkeletonCard() {
    return (
        <div className="flex flex-col overflow-hidden border rounded-xl border-[var(--line)] bg-[var(--surface)] animate-pulse h-[400px]">
            <div className="flex-1 w-full bg-[var(--line)]/50" />
            <div className="p-6 space-y-3 bg-[var(--surface)] border-t border-[var(--line)] h-1/3">
                <div className="w-1/2 h-5 rounded bg-[var(--line)]" />
                <div className="w-full h-3 rounded bg-[var(--line)]/50" />
                <div className="w-3/4 h-3 rounded bg-[var(--line)]/50" />
            </div>
        </div>
    );
}
