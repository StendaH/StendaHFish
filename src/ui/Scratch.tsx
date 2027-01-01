type SquareProps = { // The properties for the square component

    symbol: string, // The symbol to display in the square
    isLight: boolean // Whether the square is light or dark

}

/**
 *
 * Renders one square of the chess board.
 *
 */

export function ChessSquare( { symbol, isLight } : SquareProps ) {

    let colourName = 'dark' // Default to dark squares

    // Light squares get their own class
    if( isLight ) {

        colourName = 'light'

    }

    return (

        <div className={ colourName }>
            { symbol }
        </div>

    )

}
