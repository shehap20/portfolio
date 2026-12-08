import { Container } from "@/components/layout/Container";

export default function LocaleLoading() {
  return (
    <div className="py-16 sm:py-24" aria-busy="true" aria-label="Loading">
      <Container size="lg">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="h-12 w-3/4 animate-pulse rounded-sm bg-bg-elevated" />
            <div className="h-5 w-1/2 animate-pulse rounded-sm bg-bg-elevated" />
            <div className="mt-2 flex gap-3">
              <div className="h-11 w-36 animate-pulse rounded-sm bg-bg-elevated" />
              <div className="h-11 w-32 animate-pulse rounded-sm bg-bg-elevated" />
            </div>
          </div>
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="aspect-[4/5] w-full max-w-[350px] animate-pulse rounded-xl border border-border-subtle bg-bg-elevated" />
          </div>
        </div>
      </Container>
    </div>
  );
}
