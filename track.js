//this file is for the Track class
class Track {
    constructor(trackID, wallID, offTrackID, levelID){
        this.trackID = trackID;
        this.wallID = wallID;
        this.offTrackID = offTrackID;
        this.levelID = levelID;
    } 
    gridStructure(){
        //0 = offTrack, 1 = track, 2 = wall 
        for (let row in this.gridLayout){
            for (let cell of row){
                if (row == 13)
            }
        }
    }
}