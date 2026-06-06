import { supabase } from "../config/supabase";


export const answerApi = {
  createAnswer: async ({
    name,
    answer,
    questionId,
  }) => {
    const { data, error } = await supabase
      .from("master_answer")
      .insert({
        name,
        answer,
        question_id: questionId,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  },
};