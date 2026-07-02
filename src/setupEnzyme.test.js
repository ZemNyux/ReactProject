import Enzyme from "enzyme";
import Adapter from "@cfaester/enzyme-adapter-react-18";

test("enzyme adapter is present for complex scenario tests", () => {
  Enzyme.configure({ adapter: new Adapter() });
  expect(typeof Enzyme.mount).toBe("function");
});
