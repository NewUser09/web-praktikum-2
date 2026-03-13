type Props = {
    params: {
        slug: any
    }
}
export default async function Article({ params }: Props) {
    return (
        <div>
            <h1>Artikel:{ params.slug}</h1>
        </div>
    );
}