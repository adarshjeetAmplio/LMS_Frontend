import {useAuth} from '@/context/borrower-context';
export default function Navbar(){
    const { user } = useAuth();

    const getInitials = (name: string) => {
        if (!name) return "U"; // fallback for "User"
        const parts = name.trim().split(" ");
        if (parts.length === 1) return parts[0][0].toUpperCase();
        return parts[0][0].toUpperCase() + parts[parts.length - 1][0].toUpperCase();
    };

    return (
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold mb-2">
              Hi{" "}
              {user?.profile?.name
                ? user.profile.name.charAt(0).toUpperCase() +
                  user.profile.name.slice(1)
                : "User"}
            </h1>
            <p>Welcome back, here’s your loan overview</p>
          </div>
          <div className="p-1 rounded-[150px] flex items-center space-x-2 min-w-[200px] bg-[#F9FAFB]">
            <h1 className="rounded-full text-white bg-black p-2 m-[2px] w-8 h-8 flex items-center justify-center">
              {getInitials(user?.profile?.name || "User")}
            </h1>
            <p className="ml-2">
              {user?.profile?.name
                ? user.profile.name.charAt(0).toUpperCase() +
                  user.profile.name.slice(1)
                : "User"}
            </p>
          </div>
        </div>
    )
}