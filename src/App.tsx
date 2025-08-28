import Increase from "./components/b1/Increase";
import UserList from "./components/b2/UserList";
import Form from "./components/b3/Form";
import ColorPicker from "./components/b4/ColorPicker";
import Context from "./components/demo/Context";
import Parent from "./components/demo/Parent";
import DemoUseRe from "./components/DemoUseRe";
import InputText from "./components/b5/InputText";
import InputRadio from "./components/b6/InputRadio";
import Todo from "./components/b7/Todo";
import TaskContextProvider from "./components/context/TaskContextProvider";

function App() {
  return (
    <>
      {/* <DemoUseRe/>
      <Context/>
      <Parent/> */}
      {/* <Increase/> */}
      {/* <UserList/> */}
      {/* <Form/> */}
      <TaskContextProvider/>
      {/* <ColorPicker/>
      <InputText/>
      <InputRadio/>
      <Todo/> */}
      
    </>
  );
}

export default App;
