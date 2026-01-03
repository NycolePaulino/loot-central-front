import { FaGoogle, FaFacebook, FaDiscord } from "react-icons/fa";

const providers = [
  { id: "google", icon: FaGoogle },
  { id: "facebook", icon: FaFacebook },
  { id: "discord", icon: FaDiscord },
];

export function SocialLoginButtons() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {providers.map(({ id, icon: Icon }) => (
        <button
          key={id}
          className="flex justify-center items-center bg-surface border border-border-color rounded-xl py-3 hover:bg-surface-hover transition"
        >
          <Icon className="text-xl" />
        </button>
      ))}
    </div>
  );
}
