import Button from "../atoms/Button";

export default function ChartControls({ setType }: any) {
  return (
    <div>
      <Button label="Bar" onClick={() => setType("bar")} />
      <Button label="Line" onClick={() => setType("line")} />
      <Button label="Pie" onClick={() => setType("pie")} />
    </div>
  );
}