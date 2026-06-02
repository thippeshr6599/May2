import { useSearchParams } from "react-router-dom";

const users = [
  {
    id: 1,
    name: "Thippesh",
    email: "Thippeshr@gmail.com",
    role: "Developer",
    location: "Banglore",
  },
  {
    id: 2,
    name: "Likhitha",
    email: "Likhitha@gmail.com",
    role: "Nurse",
    location: "Banglore",
  },
  {
    id: 3,
    name: "Chandan",
    email: "Chandan@example.com",
    role: "Tester",
    location: "Mysore",
  },
  {
    id: 4,
    name: "Emma Wilson",
    email: "emma@example.com",
    role: "Manager",
    location: "Boston",
  },
  {
    id: 5,
    name: "Olivia Taylor",
    email: "olivia@example.com",
    role: "Developer",
    location: "Seattle",
  },
  {
    id: 6,
    name: "William Lee",
    email: "william@example.com",
    role: "Designer",
    location: "Austin",
  },
  {
    id: 7,
    name: "Sophia Harris",
    email: "sophia@example.com",
    role: "Tester",
    location: "Denver",
  },
  {
    id: 8,
    name: "James Clark",
    email: "james@example.com",
    role: "Manager",
    location: "Miami",
  },
  {
    id: 9,
    name: "Isabella Lewis",
    email: "isabella@example.com",
    role: "Developer",
    location: "Atlanta",
  },
  {
    id: 10,
    name: "Benjamin Walker",
    email: "ben@example.com",
    role: "Designer",
    location: "Phoenix",
  },
  {
    id: 11,
    name: "Mia Hall",
    email: "mia@example.com",
    role: "Tester",
    location: "Houston",
  },
  {
    id: 12,
    name: "Lucas Allen",
    email: "lucas@example.com",
    role: "Manager",
    location: "Las Vegas",
  },
  {
    id: 13,
    name: "Charlotte Young",
    email: "charlotte@example.com",
    role: "Developer",
    location: "San Diego",
  },
  {
    id: 14,
    name: "Henry King",
    email: "henry@example.com",
    role: "Designer",
    location: "Portland",
  },
  {
    id: 15,
    name: "Amelia Scott",
    email: "amelia@example.com",
    role: "Tester",
    location: "Nashville",
  },
  {
    id: 16,
    name: "Daniel Green",
    email: "daniel@example.com",
    role: "Manager",
    location: "Detroit",
  },
  {
    id: 17,
    name: "Harper Adams",
    email: "harper@example.com",
    role: "Developer",
    location: "Orlando",
  },
  {
    id: 18,
    name: "Alexander Baker",
    email: "alex@example.com",
    role: "Designer",
    location: "Charlotte",
  },
  {
    id: 19,
    name: "Evelyn Nelson",
    email: "evelyn@example.com",
    role: "Tester",
    location: "Columbus",
  },
  {
    id: 20,
    name: "Matthew Carter",
    email: "matthew@example.com",
    role: "Manager",
    location: "San Jose",
  },
];

 function Pagination() {
  const [searchParams, setSearchParams] = useSearchParams();

  const recordsPerPage = 5;

  const page = Number(searchParams.get("page")) || 1;

  const totalPages = Math.ceil(users.length / recordsPerPage);

  const startIndex = (page - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;

  const currentUsers = users.slice(startIndex, endIndex);

  const handleNext = () => {
    if (page < totalPages) {
      setSearchParams({ page: page + 1 });
    }
  };

  const handlePrevious = () => {
    if (page > 1) {
      setSearchParams({ page: page - 1 });
    }
  };

  return (
    <div className="container">
      <h1>User Management</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Location</th>
          </tr>
        </thead>

        <tbody>
          {currentUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.location}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button
          onClick={handlePrevious}
          disabled={page === 1}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          onClick={handleNext}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
export default Pagination;