import { useState } from "react";

function Header() {
  return (
    <>
      <h1>Magnum Piering</h1>
      <h2>Single Part Voucher</h2>
    </>
  )
}

function VoucherForm(
  {
    employee,
    onEmployeeChange,
    jobNumber,
    onJobNumberChange,
    onStartTimeChange,
    onSetActive
  }
) {

  function setActive(e, onSetActive) {
    e.preventDefault()
    onSetActive(true)
  }

  return (
    <form className="w-fit border rounded-lg p-2 ml-2 flex flex-col" onSubmit={(e) => setActive(e, onSetActive)}>
      <label className="flex flex-row justify-between items-center">
        Employee Code
      <input
        value={employee}
        onChange={e => onEmployeeChange(e.target.value)}
        className="w-fit border rounded-md ml-2 p-1" />
      </label>
      <label className="flex flex-row justify-between items-center">
        Job Number
      <input
        value={jobNumber}
        onChange={e => onJobNumberChange(e.target.value)}
        className="w-fit border rounded-md ml-2 p-1" />
      </label>
      <button type="submit" onClick={() => onStartTimeChange(Date.now().toString())}>Start</button>
    </form>
  )
}

function LoggedIn() {
  return (
    <p>You have started a job!</p>
  )
}

export default function App() {
  const [ employee, setEmployee ] = useState("")
  const [ jobNumber, setJobNumber ] = useState("")
  const [ startTime, setStartTime ] = useState("")
  const [ isActive, setIsActive ] = useState(false)

  return (
    <>
      <Header />

      { isActive ? (
        <LoggedIn />
      ) : (
        <VoucherForm
          employee={employee}
          onEmployeeChange={setEmployee}
          jobNumber={jobNumber}
          onJobNumberChange={setJobNumber}
          onStartTimeChange={setStartTime}
          onSetActive={setIsActive}
        />
      )}
    </>
  );
}
