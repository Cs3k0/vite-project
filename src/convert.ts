import { parse } from 'csv-parse/sync';
import * as fs from "fs";
import  type Game from './inter';

    const filePath: string = './src/assets/games.csv';
    const data = fs.readFileSync(filePath, "utf-8");
    const Games: Game[] = parse(data, {
      columns: true,
      skip_empty_lines: true,   
        delimiter: ',',
        bom: true
    });
    console.log(Games);
    
    


fs.writeFileSync('./done.json', JSON.stringify(Games, null, 2));

