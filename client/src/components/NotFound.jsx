import Button from "./Button";
import EmptyState from "./EmptyState";
import { RiHomeLine } from "react-icons/ri";

const NotFound = ({
  title = "Page not found",
  description = "The page you're looking for doesn't exist.",
}) => {
  return (
    <EmptyState title={title} description={description}>
      <Button to="/" className="text-md font-medium">
        <RiHomeLine className="text-lg"/>
        Back to home
      </Button>
    </EmptyState>
  );
};

export default NotFound;
