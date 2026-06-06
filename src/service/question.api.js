import { supabase } from "../config/supabase"

export const questionApi = {
  createQuestion: async ({ question, answer, point }) => {
    const { data, error } = await supabase
      .from("master_question")
      .insert({
        question,
        answer,
        point,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    const qrValue = `${window.location.origin}/questions/${data.id}`;

    const { error: updateError } = await supabase
      .from("master_question")
      .update({
        qr_value: qrValue,
      })
      .eq("id", data.id);

    if (updateError) {
      throw updateError;
    }

    return {
      ...data,
      qr_value: qrValue,
    };
  },

  getQuestions: async () => {
    const { data, error } = await supabase
      .from("master_question")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  },

  getQuestionById: async (id) => {
    const { data, error } = await supabase
      .from("master_question")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      throw error;
    }

    return data;
  },

  deleteQuestion: async (id) => {
    const { error } = await supabase
      .from("master_question")
      .delete()
      .eq("id", id);

    if (error) {
      throw error;
    }
  },
};