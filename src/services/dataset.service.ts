import { packageSearch } from "../api/ckan";

export async function getDatasets() {

    return await packageSearch({
        rows: 20,
    });
}