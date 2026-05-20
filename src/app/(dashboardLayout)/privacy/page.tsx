import PrivacyPolicyEditor from "@/components/page/privacy/PrivacyPolicyEditor";

export const metadata = {
  title: "Privacy Policy | Dashboard",
  description: "Manage privacy policy details in real time.",
};

const PrivacyPolicyPage = () => {
  return (
    <>
      <PrivacyPolicyEditor />
    </>
  );
};

export default PrivacyPolicyPage;
