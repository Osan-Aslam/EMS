import StatCard from "../../components/DashboardComponents/StatCard";
import EmployeeTable from "../../components/DashboardComponents/EmployeeTable";
import UpcomingBirthdays from "../../components/DashboardComponents/UpcommingBirthdays";
import Leave from "../../components/DashboardComponents/Leave";
import Events from "../../components/DashboardComponents/Events";
import { getUpcomingBirthdays } from "../../utils/getUpcommingBirthday";
import { MockEmployee } from "@/Data/MockEmployee";

export default function Dashboard() {
  const mockData = MockEmployee;
  const departments = [...new Set(mockData.map((e) => e.department))];

  const upcomingBirthdays = getUpcomingBirthdays(mockData);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Employees" value={mockData.length} />
        <StatCard
          title="On Leave"
          value={mockData.filter((e) => e.leaves > 0).length}
        />
        <StatCard title="Upcoming Birthdays" value={upcomingBirthdays.length} />
        <StatCard title="Active Employees" value={mockData.length} />
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="w-full lg:w-2/3">
          <EmployeeTable employees={mockData} departments={departments} />
        </div>

        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          <UpcomingBirthdays employees={mockData} />
          <Leave leaves={mockData} />
          <Events events={mockData} />
        </div>
      </div>
    </div>
  );
}
