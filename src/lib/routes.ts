export const ROUTES = {
  home: "/",
  sendOtp: "/auth/send-otp",
  accommodations: (q?: string) =>
    q ? `/accommodations?q=${encodeURIComponent(q)}` : "/accommodations",
  accommodation: {
    getHref: ({ id }: { id: string }) => `/accommodations/${id}`,
  },
  reservations: {
    getHref: (userId?: string) =>
      `/app/reservations${userId ? `?userId=${userId}` : ""}`,
  },
  // dynamic routes: use functions
  // blog: {
  //   list: "/blog",
  //   post: (slug: string) => `/blog/${slug}`,
  // },
  // user: {
  //   profile: (id: string | number) => `/users/${id}`,
  //   settings: (id: string | number) => `/users/${id}/settings`,
  // },
  // search: (q: string) => `/search?q=${encodeURIComponent(q)}`,
  // with query params
  discussions: {},
  discussion: {
    getHref: (id: string) => `/app/discussions/${id}`,
  },
  users: {
    getHref: () => "/app/users",
  },
  profile: {
    getHref: () => "/app/profile",
  },
} as const;

//how to use?
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { redirect } from "next/navigation";
// import { ROUTES } from "@/lib/routes";

// // Link
// <Link href={ROUTES.about}>About</Link>
// <Link href={ROUTES.blog.post("my-first-post")}>Read</Link>

// // Programmatic navigation (client component)
// const router = useRouter();
// router.push(ROUTES.dashboard);

// // Server redirect
// redirect(ROUTES.login);
