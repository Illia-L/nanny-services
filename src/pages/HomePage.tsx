import AppLink from "../components/ui/AppLink";
import UserWidget from "../components/UserWidget";

function HomePage() {
  return (
    <div className="mx-auto h-screen max-h-200 max-w-360 p-4 md:p-5 xl:p-8">
      <div className="h-full overflow-hidden rounded-2xl bg-[linear-gradient(var(--color-primary),var(--color-primary)),linear-gradient(#12141799,#12141799),url(/img/hero.webp)] bg-size-[50%_100%,50%_100%,auto_100%] bg-position-[left_center,right_center,right_center] bg-no-repeat md:rounded-3xl xl:rounded-[30px]">
        <header className="flex items-center justify-end border-b-1 border-[#FBFBFB66] px-24 xl:h-22">
          <p className="mr-auto text-2xl/[1.17] font-medium tracking-[-0.02em] text-[#FBFBFB]">
            Nanny.Services
          </p>

          <nav className="mr-19">
            <ul className="flex gap-2">
              <li>
                <AppLink to="/" className="px-4">
                  Home
                </AppLink>
              </li>

              <li>
                <AppLink to="/nannies" className="px-4">
                  Nannies
                </AppLink>
              </li>
            </ul>
          </nav>

          <UserWidget />
        </header>

        <div className="flex">
          <div className="w-65/100 pt-41 pr-16 pl-24 md:w-1/2">
            <p className="text-[70px]/[1] font-medium tracking-[-0.03em] text-[#FBFBFB]">
              Make Life Easier for the Family:
            </p>

            <h1 className="mt-7 text-[28px]/[30px] tracking-[-0.02em] text-[#FBFBFB]">
              Find Babysitters Online for All Occasions
            </h1>

            <AppLink
              to="/nannies"
              variant="outline"
              size="xl"
              className="mt-16 w-[231px]"
            >
              Get started
            </AppLink>
          </div>

          <div className="rounded-[20px] bg-[#FBFBFB] p-4"></div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
