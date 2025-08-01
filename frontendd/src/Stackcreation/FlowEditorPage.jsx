// FlowEditorPage.jsx
import { useParams } from "react-router-dom";

const FlowEditorPage = () => {
  const { stackName } = useParams();

  return (
    <div>
      <h1>Flow Editor for: {decodeURIComponent(stackName)}</h1>
      {/* rest of your flow editor UI */}
    </div>
  );
};
