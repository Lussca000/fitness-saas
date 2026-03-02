import { Request, Response } from "express";

//endpoint para checar se a API está rodando, pode ser usado para monitoramento de saúde da aplicação
export const getHealth = (req: Request, res: Response) => {
  res.send("Ok!");
};
