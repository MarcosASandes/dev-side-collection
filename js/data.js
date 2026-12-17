const baseUrl = "./../projects/projects.json";

export const getProjects = async (filters) => {
  try {
    const { searchTerm, category } = filters;
    const search = searchTerm.toLowerCase().trim();
    const response = await fetch(baseUrl);
    const data = await response.json();
    return data.filter((p) => {
      return (
        (category === "all" || p.category === category) &&
        (p.title.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search))
      );
    });
  } catch (err) {
    console.log(`Ha ocurrido un error: ${err}`);
  }
};

export const getCategoryOptions = () => {
  return ["App", "Component", "Bento", "Landing Page"];
};
