export const getAppointmentStatus = (time: string) => {
  const now = new Date();

  const appointmentTime = new Date();

  const [clock, period] = time.split(" ");
  let [hours, minutes] = clock.split(":").map(Number);

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  appointmentTime.setHours(hours);
  appointmentTime.setMinutes(minutes);
  appointmentTime.setSeconds(0);

  return now >= appointmentTime
    ? "Completed"
    : "Upcoming";
};