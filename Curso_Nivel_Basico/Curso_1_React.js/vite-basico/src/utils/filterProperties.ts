import type { PropertyType } from "../types/propertyType";

export function filterProperties(
    properties: PropertyType[],
    searchText: string
): PropertyType[] {
    const normalizedSearch = searchText.trim().toLowerCase();

    if (!normalizedSearch) {
        return properties;
    }

    return properties.filter((property) => {
        return (
            property.title.toLowerCase().includes(normalizedSearch) ||
            property.location.toLowerCase().includes(normalizedSearch) ||
            property.type.toLowerCase().includes(normalizedSearch)
        );
    });
}