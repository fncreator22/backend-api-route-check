import { useEffect, useState } from "react";
import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Admin() {

  const API_URL =
    import.meta.env.VITE_API_URL;

  const token =
    localStorage.getItem("token");

  const [data, setData] = useState([]);

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCalculations: 0,
  });

  // FETCH HISTORY
  const fetchAllHistory = async () => {

    try {

      const response = await axios.get(
        `${API_URL}/admin/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(response.data);

      // TOTAL USERS
      const users =
        new Set(
          response.data.map(
            item => item.username
          )
        );

      setStats({
        totalUsers: users.size,
        totalCalculations:
          response.data.length,
      });

    } catch (error) {

      console.log(error);

    }
  };

  // DELETE ALL
  const deleteAllHistory = async () => {

    try {

      await axios.delete(
        `${API_URL}/admin/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData([]);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    fetchAllHistory();

  }, []);

  // CHART DATA
  const chartData = [];

  const userMap = {};

  data.forEach((item) => {

    if (userMap[item.username]) {

      userMap[item.username]++;

    } else {

      userMap[item.username] = 1;

    }
  });

  for (let user in userMap) {

    chartData.push({
      name: user,
      calculations: userMap[user],
    });
  }

  return (

    <div className="admin-page">

      <h1 className="admin-title">
        Admin Dashboard
      </h1>

      {/* CARDS */}
      <div className="admin-cards">

        <div className="admin-card">
          <h2>Total Users</h2>
          <p>{stats.totalUsers}</p>
        </div>

        <div className="admin-card">
          <h2>Total Calculations</h2>
          <p>
            {stats.totalCalculations}
          </p>
        </div>

      </div>

      {/* CHART */}
      <div className="chart-box">

        <h2>
          User Activity Chart
        </h2>

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <BarChart data={chartData}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="calculations"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* DELETE BUTTON */}
      <button
        className="delete-btn"
        onClick={deleteAllHistory}
      >
        Delete All History
      </button>

      {/* USER TABLE */}
      <div className="table-container">

        <table>

          <thead>

            <tr>

              <th>User</th>

              <th>Expression</th>

              <th>Result</th>

            </tr>

          </thead>

          <tbody>

            {
              data.map(
                (item, index) => (

                  <tr key={index}>

                    <td>
                      {item.username}
                    </td>

                    <td>
                      {item.expression}
                    </td>

                    <td>
                      {item.result}
                    </td>

                  </tr>
                )
              )
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Admin;