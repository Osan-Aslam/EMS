export const getUpcomingBirthdays = (mockData) => {
  const today = new Date();
  return mockData.filter((emp) => {
    const bday = new Date(emp.birthday);
    const nextBday = new Date(
      today.getFullYear(),
      bday.getMonth(),
      bday.getDate(),
    );
    if (nextBday < today) nextBday.setFullYear(today.getFullYear() + 1);
    const daysLeft = Math.ceil((nextBday - today) / (1000 * 60 * 60 * 24));
    return daysLeft <= 30;
  });
};
