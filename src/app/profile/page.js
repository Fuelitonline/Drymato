import ProfileClient from "./ProfileClient";

export const metadata = {
    title: "My Profile | Drymato Foods India",
    robots: { index: false, follow: false },
};

export default function ProfilePage() {
    return <ProfileClient />;
}