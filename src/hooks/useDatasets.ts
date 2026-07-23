import { useEffect, useState } from "react";
import { getDatasets } from "../services/dataset.service";

export function useDatasets() {

    const [datasets, setDatasets] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getDatasets()
            .then((data) => {
                setDatasets(data.results);
            })
            .finally(() => setLoading(false));

    }, []);

    return {
        datasets,
        loading,
    };
}