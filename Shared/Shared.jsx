import { supabase } from "../config/supabase";

// Get favorites
const GetFavList = async (user) => {

  const email = user?.primaryEmailAddress?.emailAddress;

  const { data, error } = await supabase
    .from("user_fav_pet")
    .select("pet_id")
    .eq("user_email", email);

  if(error){
    console.log("Fav Fetch Error:",error)
    return {favorites:[]}
  }

  const ids = data.map(item => item.pet_id)

  return { favorites: ids }

};


// Add favorite
const AddFav = async (user, petId) => {

  const { error } = await supabase
    .from("user_fav_pet")
    .insert({
      user_email: user?.primaryEmailAddress?.emailAddress,
      pet_id: petId
    });

  if(error){
    console.log("Add Fav Error:",error)
  }

};


// Remove favorite
const RemoveFav = async (user, petId) => {

  const { error } = await supabase
    .from("user_fav_pet")
    .delete()
    .eq("user_email", user?.primaryEmailAddress?.emailAddress)
    .eq("pet_id", petId);

  if(error){
    console.log("Remove Fav Error:",error)
  }

};


export default {
  GetFavList,
  AddFav,
  RemoveFav
}