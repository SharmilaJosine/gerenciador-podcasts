import fs from "fs";
import path from "path";
import { podcast } from "../models/podcast-models";


const pathData = path.join(__dirname, "../repositories/podcast.json");

export const repositoryPodcast = async (podcasName?: string): Promise<podcast[]> => {
    const data = fs.readFileSync(pathData, "utf-8")
    let jsonFile = JSON.parse(data);

if(podcasName){
    jsonFile = jsonFile.filter((podcast: { podcasName: string; }) => podcast.podcasName === podcasName)

}


    return jsonFile;
}