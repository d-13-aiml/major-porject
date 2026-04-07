import { CloudClient } from "chromadb";

export const chroma = new CloudClient({
   apiKey:'ck-A9VbTsovKTqgohVvAtoKdnvWs9r94S5WZDnSbyUvBbkG',
  tenant:'e37a053e-93a6-4147-b974-02b8bf76d36c',
  database:'uni-project-rag-chatbot'
});

export const COLLECTION_NAME = "rag_docs";