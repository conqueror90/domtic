import Image from "next/image";
import Container from "../Container";

export function StatsSection() {
  return (
    <section className="bg-slate-50 border-b border-b-slate-200">
      <Container className="py-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2">
            <span className="inline-block px-3 py-1 rounded bg-[#008BBB]/10 text-[#008BBB] text-[11px] font-bold uppercase tracking-wider">
              Nos Stats
            </span>
          </div>
        </div>
        <div className="border border-line-2 rounded-xl">
          <div className="p-4 lg:p-8 bg-linear-to-bl from-layer via-background to-background rounded-xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-y-12 sm:gap-y-0 gap-x-12">
              {/* Stat 1 */}
              <div className="relative text-center sm:before:absolute sm:before:top-1/2 sm:before:-right-6 sm:before:h-20 sm:before:border-r sm:before:border-r-slate-300 sm:before:border-line-2 sm:before:-translate-y-1/2">
                <svg
                  className="shrink-0 size-6 sm:size-8 text-primary mx-auto"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                  <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
                  <path d="m21 3 1 11h-2" />
                  <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
                  <path d="M3 4h8" />
                </svg>

                <div className="mt-3 sm:mt-5">
                  <h3 className="text-lg sm:text-3xl font-semibold text-foreground">
                    2,000+
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-muted-foreground">
                    Partenaires Domtic
                  </p>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="relative text-center sm:before:absolute sm:before:top-1/2 sm:before:-right-6 sm:before:h-20 sm:before:border-r sm:before:border-r-slate-300 sm:before:border-line-2 sm:before:-translate-y-1/2">
                <div className="flex justify-center items-center -space-x-5">
                  <img
                    className="relative z-20 shrink-0 size-8 rounded-full border-[3px] border-line-2"
                    src="https://images.unsplash.com/photo-1601935111741-ae98b2b230b0?auto=format&fit=facearea&facepad=2&w=320&h=320&q=80"
                    alt="Customer avatar"
                    width={32}
                    height={32}
                  />
                  <img
                    className="relative z-10 shrink-0 size-8 rounded-full border-[3px] border-line-2"
                    src="https://images.unsplash.com/photo-1570654639102-bdd95efeca7a?auto=format&fit=facearea&facepad=2&w=320&h=320&q=80"
                    alt="Customer avatar"
                    width={32}
                    height={32}
                  />
                  <img
                    className="relative shrink-0 size-8 rounded-full border-[3px] border-line-2"
                    src="https://images.unsplash.com/photo-1679412330254-90cb240038c5?auto=format&fit=facearea&facepad=2.5&w=320&h=320&q=80"
                    alt="Customer avatar"
                    width={32}
                    height={32}
                  />
                </div>

                <div className="mt-3 sm:mt-5">
                  <h3 className="text-lg sm:text-3xl font-semibold text-foreground">
                    95%
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-muted-foreground">
                    Clients Satisfaits
                  </p>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="relative text-center">
                <svg
                  className="shrink-0 size-6 sm:size-8 text-primary mx-auto"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
                  <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
                  <path d="m2 16 6 6" />
                  <circle cx="16" cy="9" r="2.9" />
                  <circle cx="6" cy="5" r="3" />
                </svg>

                <div className="mt-3 sm:mt-5">
                  <h3 className="text-lg sm:text-3xl font-semibold text-foreground">
                    500
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-muted-foreground">
                    Interventions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default StatsSection;
