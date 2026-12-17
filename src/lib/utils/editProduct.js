import readData from "./readData";
import writeData from "./writeData";

const editProduct = async (id, modifiedProperties) => {
  const data = await readData();

  const productExists = data.some((product) => product.id === Number(id));

  if (!productExists) {
    throw new Error(`Product with id ${id} not found`);
  }

  const modifiedArray = data.map((product) =>
    product.id === Number(id)
      ? { ...product, ...modifiedProperties }
      : product
  );

  await writeData(modifiedArray);

  return { message: `Product id:${id} has been modified!` };
};

export default editProduct;