import { Request, Response } from 'express';
import RouteService from '../services/routeServices';

class RouteController {
    async createPointSet(req: Request, res: Response) {
        try {
            const pointSet = await RouteService.createPointSet(req.body);
            res.status(201).json({ 
                message: "Pontos de entrega cadastrados com sucesso.", 
                id: pointSet._id 
            });
        } catch (error: any) {
            res.status(400).json({ error: "Os pontos de entrega devem ser um array não vazio." });
        }
    }

    async getPointSet(req: Request, res: Response) {
        try {
            const pointSet = await RouteService.getPointSetById(req.params.id);
            res.status(200).json(pointSet);
        } catch (error: any) {
            res.status(404).json({ error: "Conjunto de pontos não encontrado." });
        }
    }
    
    async updatePointSet(req: Request, res: Response) {
        try {
            const pointSet = await RouteService.updatePointSet(req.params.id, req.body);
            res.status(200).json(pointSet);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async calculateRoute(req: Request, res: Response) {
        try {
            const route = await RouteService.calculateAndSaveRoute(req.params.id);
            res.status(200).json({ 
                ordemRota: route.route, 
                distanciaTotal: route.totalDistance 
            });
        } catch (error: any) {
            res.status(404).json({ error: "Conjunto de pontos não encontrado." });
        }
    }

    async getHistory(req: Request, res: Response) {
        try {
            const history = await RouteService.getRouteHistory();
            res.status(200).json(history);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async deleteRoute(req: Request, res: Response) {
        try {
            await RouteService.deleteRoute(req.params.id);
            res.status(204).send();
        } catch (error: any) {
            res.status(404).json({ error: "Rota não encontrada." });
        }
    }
}

export default new RouteController();