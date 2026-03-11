import supabase from "../../utils/supabase";

export const getProductsAction = () => async (dispatch) => {
  const { data, error } = await supabase.from("Supgor").select("*");
  if (!error) {
    dispatch({ type: "GET_PRODUCTS", payload: data });
  }
};

export const productAddAction = (productData) => async (dispatch) => {
  try {
    const { data, error } = await supabase
      .from("Supgor")
      .insert([productData])
      .select();

    if (error) throw error;

    dispatch({
      type: "CREATE_PRODUCT",
      product: data[0] 
    });
  } catch (error) {
  }
};

export const productEditAction = (id, updatedData) => async (dispatch) => {
  try {
    const { data, error } = await supabase
      .from("Supgor")
      .update(updatedData)
      .eq("id", id)
      .select(); 

    if (error) throw error;

    dispatch({
      type: "EDIT_PRODUCT",
      id: id,
      update: data[0] 
    });
    
    alert("Uğurla yeniləndi!");
  } catch (error) {
    console.error(error.message);
  }
};
export const productDeleteAction = (id) => async (dispatch) => {
  try {
    const { error } = await supabase
      .from("Supgor")
      .delete()
      .eq("id", id);

    if (error) throw error;

    dispatch({
      type: "DELETE_PRODUCT",
      id: id 
    });
  } catch (error) {
  }
};