import { api } from "@/controllers/api";
import { AppError } from "@/shared/utils/app-error";
import { useEffect } from "react";
import { useAuth } from "./use-auth";
import { useToast } from "./use-toast";

export function useApiInterceptor() {
  const toast = useToast();
  const { signOut, user } = useAuth();

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => {
        if (response.data.message) {
          toast({
            title: response.data.message,
            type: "success",
          });
        }

        return response;
      },
      async (error) => {
        const errorData = {
          status: error.response.status,
          message:
            error.response?.data?.message ||
            error.response?.data?.errors?.message ||
            error.response?.data?.errors?.field?.message ||
            error.response?.data?.error?.message ||
            error.response?.data?.errors?.[0]?.message ||
            "Erro no servidor interno",
          errors: error.response?.data.errors
            ? error.response?.data?.errors
            : error.response?.data?.error,
        } as AppError;

        console.log("ERRO ===>", errorData);

        if (errorData.status === 401) {
          await signOut(errorData.status);
        }

        const title = errorData.message;

        errorData.status !== 404 &&
          toast({
            //title: `${errorData.status}: ${title}`,
            title,
            type: "error",
          });

        return Promise.reject(new AppError(errorData));
      }
    );

    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, [toast, user.user_id]);
}
