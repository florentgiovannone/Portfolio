import { profile } from "../data/site";
import { useCvAvailable } from "../hooks/useCvAvailable";

type CvLinkProps = {
  className: string;
};

function CvLink({ className }: CvLinkProps) {
  const available = useCvAvailable();

  if (!available) return null;

  return (
    <a className={className} href={profile.cvPath} download>
      Download CV
    </a>
  );
}

export default CvLink;
