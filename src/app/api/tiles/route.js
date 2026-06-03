import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request) {

  const filePath = path.join(process.cwd(), "src/data/tiles.json");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const tiles = JSON.parse(fileContents);


  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");

  let filteredTiles = tiles;
  if (search) {
    filteredTiles = tiles.filter((tile) =>
      tile.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  return NextResponse.json(filteredTiles);
}