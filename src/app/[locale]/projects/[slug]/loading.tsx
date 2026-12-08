import { Container } from "@/components/layout/Container";

export default function ProjectDetailLoading() {
  return (
    <section className="py-12 sm:py-16" aria-busy="true" aria-label="Loading project">
      <Container size="lg">
        <div className="h-4 w-32 animate-pulse rounded-sm bg-bg-elevated" />

        <div className="mt-6 flex flex-col gap-3 border-b border-border-subtle pb-6">
          <div className="h-5 w-24 animate-pulse rounded-sm bg-bg-elevated" />
          <div className="h-10 w-2/3 animate-pulse rounded-sm bg-bg-elevated" />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full animate-pulse rounded-sm border border-border-subtle bg-bg-elevated" />
            <div className="mt-3 flex gap-2">
              <div className="h-14 w-20 animate-pulse rounded-sm bg-bg-elevated" />
              <div className="h-14 w-20 animate-pulse rounded-sm bg-bg-elevated" />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="h-36 animate-pulse rounded-sm border border-border-subtle bg-bg-elevated" />
            <div className="h-28 animate-pulse rounded-sm border border-border-subtle bg-bg-elevated" />
            <div className="h-52 animate-pulse rounded-sm border border-border-subtle bg-bg-elevated" />
          </div>
        </div>
      </Container>
    </section>
  );
}
