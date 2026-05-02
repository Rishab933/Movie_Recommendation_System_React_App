export function getRecommendation(viewedMovies, allMovies){
    if(viewedMovies.length === 0) return []

    const viewedGenres = viewedMovies.flatMap(m=>m.genres)

    const genresScore = {}
    viewedGenres.forEach(g => {
        genresScore[g] = (genresScore[g] || 0) + 1
    })

    const viewedIds = new Set(viewedMovies.map(m=>m.id))

    const scored = allMovies.filter(m=> !viewedIds.has(m.id)).map(m=>({
        ...m,
        score: m.genres.reduce((sum, g)=> sum+(genresScore[g] || 0),0)
    }))
    .filter(m=>m.score>0)
    .sort((a,b)=>b.score - a.score)

    return scored.slice(0,10)
}