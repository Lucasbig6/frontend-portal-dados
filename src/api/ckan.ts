import { api } from "./client";

/* Listar Conjuntos de Dados*/
export async function packageSearch(params = {})  {
    const { data } = await api.get("/package_search", {
        params,
    });

    return data.result;
}

/* Listar Organizacoes */
export async function organizationList() {
    const { data } = await api.get("/organization_list");

    return data.result;
}

/* Listar Grupos */
export async function groupList() {
    const { data } = await api.get("/group_list");

    return data.result;
}

/* Listar Indentificadores */
export async function tagList() {
    const { data } = await api.get("/tag_list");

    return data.result;
}