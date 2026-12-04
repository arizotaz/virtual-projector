import { useEffect } from "react";
import { GetBackendStr, UserData } from "../utilities/browser_utils";
import { AuthUser } from "@virtual-projector/shared";

import styles from "../styles/navbar.module.css"

const ROLE_BADGE: Record<string, string> = {
    Administrator: "text-bg-danger",
    Teacher: "text-bg-warning",
    Student: "text-bg-info",
};
const ROLE_HOME: Record<string, string> = {
    student: "/student",
    teacher: "/teacher",
    administrator: "/admin",
    super: "/admin",
};

export default function Navbar({ user }: { user: AuthUser | undefined | null }) {
    // if user can be resolved => valid sid cookie and session can find them in DB
    async function handleLogout() {
        const endpoint = GetBackendStr("/logout");
        const response = await fetch(endpoint, {
            method: "POST",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error(`Failed to Logout: (${response.status})`);
        }
        window.location.reload();
    }

    useEffect(() => {
        if (user === null) return; // still loading, don't redirect yet
        if (user === undefined) return; // still loading, don't redirect yet
    }, [user]);

    return (
        <nav className={`${styles.navbar}`}>
            <div className={`${styles.container}`}>
                <div>
                    Virtual Projector
                </div>
                <div className={`${styles.userContent}`}>
                    {
                        user === null ? (
                            <NavUserLogin user={user} />
                        ) : (
                            <NavUserProfile user={user} />
                        )
                    }
                    <button className={`${styles.logoutBtn}`} onClick={handleLogout}>Logout</button>
                </div>
            </div>
        </nav>
    );
}

let NavUserLogin = ({ user }: { user: AuthUser | undefined | null }) => {
    return (
        <>
            <div className="loginDir">
                <button>Login</button>
            </div>
        </>
    );
}

let NavUserProfile = ({ user }: { user: AuthUser | undefined | null }) => {
    return (
        <>
            <div className={`${styles.userProfile}`}>
                <div className={`${styles.container}`}>
                    <div className={`${styles.picture}`}>
                        <div className={`${styles.profileImage}`}>
                            {user?.name.charAt(0).toUpperCase()}
                        </div>
                    </div>
                    <div className={`${styles.info}`}>
                        <p className={`${styles.name}`}>{user?.name}</p>
                        <p className={`${styles.email}`}>{user?.email}</p>

                    </div>
                </div>
            </div>
        </>
    );
}
