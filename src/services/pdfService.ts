import { apiClient } from "../api-client/axios";
import { PDF_ROUTES } from "../constants/routes/pdfRoutes";
import type { IExportPdfInput } from "../pages/UploadPDF";

export const pdfService = {
  uploadPdf:(data: FormData) =>apiClient.post(PDF_ROUTES.upload,data,{withCredentials :true}),
  extractPdf:(payload: IExportPdfInput) =>apiClient.post(PDF_ROUTES.extract,payload,{withCredentials :true})
}