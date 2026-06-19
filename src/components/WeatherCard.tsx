const WeatherCard = ({ title, value, icon }: any) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
      <div className="flex justify-center mb-2 text-blue-600">
        {icon}
      </div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-700 mt-1 capitalize">{value}</p>
    </div>
  );
};

export default WeatherCard;