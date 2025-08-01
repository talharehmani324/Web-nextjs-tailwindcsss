import { useState } from "react";
import { usePathname, useRouter } from 'next/navigation'

export default function isAuth(Component: any) {
  return function IsAuth(props: any) {
    const pathname = usePathname()
    const router = useRouter()
    const [isAuthenticatedUser, setIsAuthenticatedUser] = useState<boolean>(false);

    // TODO: Commenting out the below code as it is not working as expected from backend
    // useEffect(() => {
    //   const auth = isAuthenticated(pathname);
    //   setIsAuthenticatedUser(auth);
    //   if (!auth) {
    //     router.push("/");
    //   }
    // }, [pathname, router]);
    // return isAuthenticatedUser ? <Component {...props} /> : null; // Render based on the stored state

    return true ? <Component {...props} /> : null; // Render based on the stored state
  };
}
