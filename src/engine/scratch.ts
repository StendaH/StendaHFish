type Colour = 'white' | 'black'
type Piece = {

    type: 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king',
    colour: Colour

}

type Square = Piece | null
type Board = Square[][]

type Move = {

    row: number,
    col: number

}

export function getPawnMoves( board : Board, row : number, col : number, colour : Colour ) : Move[] {

    const moves: Move[] = []

    const piece = board[ row ][ col ]

    // If the square is empty, there are no moves to make
    if( piece === null  ) {

        return moves

    }

    // console.log( piece.colour )

    // White moves up the rows, Black moves down
    let direction: number
    let startRow: number

    // Determine the direction and starting row based on the pawn's colour
    if( colour === 'white' ) { // White

        direction = 1; // White moves up the rows
        startRow = 1;

    } else { // Black

        direction = -1; // Black moves down the rows
        startRow = 6;

    }

    // Can this pawn move two squares?
    if( row === startRow && board[ row + direction ][ col ] === null && board[ row + 2 * direction ][ col ] === null ) {

        moves.push( {
            
            row: row + 2 * direction, col: col
        
        } )

    }

    return moves

}
