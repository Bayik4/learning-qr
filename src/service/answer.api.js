import { supabase } from "../config/supabase";


export const answerApi = {
  createAnswer: async ({
    name,
    answer,
    questionId,
    point,
    isCorrect
  }) => {
    const { data, error } = await supabase
      .from("master_answer")
      .insert({
        name,
        answer,
        question_id: questionId,
        point,
        is_correct: isCorrect
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  }
};