import React from "react";

export default function Admin({employeeData,setEmployeeData}) {
  function handleSubmit(e)
  {
    e.preventDefault()
    let data={
      firstName: e.target.firstName.value,
      lastName: e.target.lastName.value,
      age: e.target.age.value,
      gender: e.target.gender.value,
      city: e.target.city.value,
      jobProfile: e.target.jobProfile.value,
      salary: e.target.salary.value
    }
    console.log(data);
    setEmployeeData([...employeeData, data]);
  }
  return (
    <div id="Admin">
      <div id="formSection">
        <form onSubmit={handleSubmit}>
          <div>
            <p>Type Your First Name:</p>
            <input name="firstName" type="text" placeholder="firstName" />
          </div>

          <div>
            <p>Type Your Last Name:</p>
            <input name="lastName" type="text" placeholder="lastName" />
          </div>

          <div>
            <p>Type Your Age:</p>
            <input name="age" type="number" placeholder="age" />
          </div>

          {/* Gender */}
          <div>
            <p>Gender:</p>
            <div>
              <input type="radio" id="male" name="gender" value="male" />
              <label for="male">Male</label>
              <input type="radio" id="female" name="gender" value="female" />
              <label for="female">Female</label>
            </div>
          </div>

          {/* City */}
          <div>
            <p>Type Which City Your Are Working:</p>
            <input name="city" type="text" placeholder="city" />
          </div>

          <div>
            <p>Type Your Job Profile:</p>
            <select name="jobProfile" id="jobProfile">
              <option value="FullStack">Ai</option>
              <option value="FullStack">Data Science</option>
              <option value="FullStack">FullStack</option>
              <option value="FrontEnd">FrontEnd</option>
              <option value="BackEnd">BackEnd</option>
              <option value="Tester">Tester</option>
            </select>
          </div>

          <div>
            <p>Type Your Salary:</p>
            <input name="salary" type="number" placeholder="salary" />
          </div>

          <button>Add Employee</button>
        </form>
      </div>

      <div id="tableSection">
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>first Name</th>
              <th>last Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>City</th>
              <th>Job Profile</th>
              <th>Salary</th>
            </tr>
          </thead>

          <tbody>
            {
              employeeData.map((emp)=>(
                <tr>
                  <td>1</td>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.age}</td>
                  <td>{emp.gender}</td>
                  <td>{emp.city}</td>
                  <td>{emp.jobProfile}</td>
                  <td>{emp.salary}</td>

                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
