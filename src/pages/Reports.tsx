import useFetch from '@/hooks/useFetch';

const Reports = () => {
  const { data, loading, error } = useFetch('/reports');

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading reports</p>;

  return (
    <>
      <h2>Reports</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </>
  );
};

export default Reports;
