import TermsAndConditionEditor from "@/components/page/terms/TermsAndConditionEditor";

export const metadata = {
  title: "Terms & Condition | Dashboard",
  description: "Manage terms & conditions in real time.",
};

const TermsAndConditionPage = () => {
  return (
    <>
      <TermsAndConditionEditor />
    </>
  );
};

export default TermsAndConditionPage;
