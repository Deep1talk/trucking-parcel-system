
import DriverDetailView from '@/components/drivers/DriverDetailView';

export default async function Page({ params }) {
    const { id } = await params;
    return <DriverDetailView id={id} />;
}
