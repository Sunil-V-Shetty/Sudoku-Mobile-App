import React, { Component } from 'react';
import { View, TextInput, StyleSheet, Text, Dimensions, Keyboard, Pressable } from 'react-native';

// Variables that store the width and height of the user's screen
const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

class InputSolve extends Component {

    // Constructor for the InputSolve class that sets initial variables
    constructor(props) {
        super(props);
        this.state = { focusedCell: null };

        // Sets the initial state for all 81 boxes to be blank
        for (let i = 0; i < 81; i++) {
            this.state[i] = '';
        }

        // Sets the initially focused item to null because the user has not selected a cell yet
        this.focusedItem = null;

        this.history = [];
        this.redoArray = [];
    }

    /**
    * Handles focused cell
    * @param {number} propertyName  Stores the number of which which cell was selected
    */
    handleFocusedItem = (propertyName) => {
        // Disables use of built-in keyboard
        Keyboard.dismiss();

        this.focusedItem = propertyName;
        this.setState({ focusedCell: propertyName });
    }

    /**
    * Handles focused number
    * @param {number} propertyName  Stores which number the user wants to enter
    */
    handleFocusedNumber = (propertyName) => {
        // Disables use of built-in keyboard
        Keyboard.dismiss();
    
        // Stores the number to enter into the selected cell
        const numberToEnter = propertyName;

        // Changes the state of the focused item if a sell is selected and updates the history array
        if (this.focusedItem != null) {
            this.recordEdit();
            this.setState({ [`${this.focusedItem}`]: numberToEnter });
        }
    }

    recordEdit = () => {
        const grid = {};
        for (let index = 0; index < 81; index++) grid[index] = this.state[index];
        this.history.push(grid);
        this.redoArray = [];
    }

    getGridValues = () => Array.from({ length: 81 }, (_, index) => this.state[index] || '');

    /**
    * Handles "Undo" button functionality
    */
    handleUndo = () => {

        if (this.history.length > 0) {
            this.redoArray.push({ ...this.state });
            this.setState(this.history.pop());
        }
    }

    /**
    * Handles "Redo" button functionality
    */
    handleRedo = () => {

        // If the redo array is not empty
        if (this.redoArray.length > 0) {

            // Gets the last move in the redo array
            this.history.push({ ...this.state });
            this.setState(this.redoArray.pop());
        }
    }

    /**
    * Handles when a change occurs in a certain cell
    */
    handleChange = (propertyName, event) => {
        const gridItem = propertyName;
        const sanitizedValue = event.replace(/[^1-9]/g, '').slice(0, 1);
        if (this.state[gridItem] !== sanitizedValue) this.recordEdit();
        this.setState({ [`${gridItem}`]: sanitizedValue });
    }

    /**
    * Handles "Clear" button functionality
    */
    handleClear = () => {

        if (this.getGridValues().some(Boolean)) this.recordEdit();
        const clearedGrid = {};
        for (let index = 0; index < 81; index++) clearedGrid[index] = '';
        this.setState(clearedGrid);

    }

    /**
    * Handles "Delete" button functionality
    */
    handleDelete = () => {

        // If the user is focused onto a certain cell
        if (this.focusedItem != null) {
            this.recordEdit();

            // Sets the state of the cell to be blank
            this.setState({ [`${this.focusedItem}`]: '' });
        }
    }

    render() {
        const { navigate } = this.props.navigation;
        var grid = []

        // Loops through all 81 cells
        for (let i = 0; i < 81; i++) {

            // Sets the extra margin between certain cells
            var extraMarginRight = 0;
            var extraMarginBottom = 0;
            if (i % 3 == 2 && i % 9 != 8) {
                extraMarginRight = 5;
            }
            if (i == 18 || i == 45) {
                extraMarginBottom = 5;
            }
            grid.push(<TextInput
                key={i}
                value={this.state[i]}
                onChangeText={this.handleChange.bind(this, (i).toString())}
                placeholder={""}
                style={[
                    componentStyles.input,
                    this.state.focusedCell === i.toString() && componentStyles.selectedInput,
                    { marginRight: extraMarginRight, marginBottom: extraMarginBottom },
                ]}
                maxLength={1}
                onFocus={this.handleFocusedItem.bind(this, (i).toString())}
                showSoftInputOnFocus={false}
                selectTextOnFocus={false}
                selectionColor={'transparent'}
            />);
        }

        // Creates buttons for all 9 numbers
        var numbers = []
        for (let i = 1; i < 10; i++) {
            i = i.toString();
            numbers.push(
                <Pressable
                    key={'num' + i}
                    accessibilityLabel={`Enter ${i}`}
                    accessibilityRole="button"
                    onPress={() => this.handleFocusedNumber(i)}
                    style={componentStyles.numberInput}
                >
                    <Text style={componentStyles.numberText}>{i}</Text>
                </Pressable>
            );
        }

        // Defines what appears on the screen
        return (
            <View style={containerStyles.container}>
                <View style={containerStyles.gridContainer}>
                    {grid}
                </View>

                <View style={containerStyles.numbersContainer}>
                    {numbers}
                </View>

                <View style={containerStyles.allButtonsContainer}>
                    <View style={componentStyles.delClearButtonsContainer}>
                        <Pressable accessibilityRole="button" onPress={this.handleDelete} style={componentStyles.mainButtons}>
                            <Text style={componentStyles.buttonText}>Delete</Text>
                        </Pressable>

                        <Pressable accessibilityRole="button" onPress={this.handleClear} style={componentStyles.mainButtons}>
                            <Text style={componentStyles.buttonText}>
                                Clear
                            </Text>
                        </Pressable>
                    </View>

                    <View style={componentStyles.undoRedoButtonsContainer}>
                        <Pressable accessibilityRole="button" onPress={this.handleUndo} style={componentStyles.mainButtons}>
                            <Text style={componentStyles.buttonText}>
                                Undo
                            </Text>
                        </Pressable>

                        <Pressable accessibilityRole="button" onPress={this.handleRedo} style={componentStyles.mainButtons}>
                            <Text style={componentStyles.buttonText}>
                                Redo
                            </Text>
                        </Pressable>
                    </View>

                    <View style={componentStyles.solveButtonContainer}>
                        <Pressable
                            accessibilityRole="button"
                            onPress={() => navigate('Solution', { grid: this.getGridValues() })}
                            style={componentStyles.solveButton}
                        >
                            <Text style={componentStyles.buttonText}>
                                Solve
                            </Text>
                        </Pressable>
                    </View>

                </View>
            </View>
        );
    }
}

// Chooses the smaller dimension between width and height for the grid to be placed in
var gridHeight = screenHeight * .56;
var gridWidth = screenWidth;

if (gridWidth < gridHeight) {
    var widthToSet = '100%';
    var itemWidth = '10%';
    var itemHeight = screenWidth * .1;
}
else {
    var widthToSet = gridHeight;
    var itemWidth = widthToSet * .1;
    var itemHeight = widthToSet * .1;
}

// CSS styles that are applied to the containers on the page
const containerStyles = StyleSheet.create({
    container: {
        flex: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1b262c',
    },
    gridContainer: {
        flex: 60,
        justifyContent: 'space-around',
        alignContent: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: widthToSet,
    },
    numbersContainer: {
        flex: 10,
        justifyContent: 'space-around',
        alignContent: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: '100%',
    },
    allButtonsContainer: {
        flex: 25,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
    }
});

// CSS styles that are applied to the components on the page
const componentStyles = StyleSheet.create({
    input: {
        width: itemWidth,
        height: itemHeight,
        padding: '.4%',
        margin: '.4%',
        textAlign: 'center',
        backgroundColor: '#226897',
        color: '#bbe1fa',
        fontSize: 30,
        borderRadius: 2,
    },
    selectedInput: {
        borderColor: '#ffffff',
        borderWidth: 2,
    },
    numberInput: {
        width: itemWidth,
        height: itemHeight,
        backgroundColor: '#bbe1fa',
        borderRadius: 2,
        alignItems: 'center',
        justifyContent: 'center',
        margin: '.4%',
    },
    numberText: {
        color: '#226897',
        textAlign: 'center',
        fontSize: 30,
    },
    delClearButtonsContainer: {
        flex: 8,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    undoRedoButtonsContainer: {
        flex: 8,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    solveButtonContainer: {
        flex: 12,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
    },
    mainButtons: {
        flex: .5,
        textAlign: 'center',
        backgroundColor: '#305a75',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginLeft: '5%',
        marginRight: '5%',
        padding: '1%'
    },
    solveButton: {
        width: '60%',
        minWidth: 160,
        maxWidth: 300,
        height: 54,
        backgroundColor: '#305a75',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 12,
        borderRadius: 6,
    },
    buttonText: {
        fontSize: 25,
        textAlign: 'center',
        color: '#BBE1FA',
        width: '100%',
        flexShrink: 0,
    }
});

export default InputSolve;
