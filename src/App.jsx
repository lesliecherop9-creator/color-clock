import { format } from "date-fns";
import "./App.css";

function App() {
  return (
    <div>
      <h1>Color Clock</h1>

      <p>
        {format(new Date(), "MM/dd/yyyy hh:mm a")}
      </p>
    </div>
  );
}

export default App;