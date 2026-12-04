import React, { Component } from 'react';
import { StyleSheet, View, Text, Linking } from 'react-native';

class About extends Component {

    // Defines the background color of the navigation header
    static navigationOptions = {
        headerStyle: { backgroundColor: '#226897' },
    }; 

    render() {

        // Defines what appears on the screen
        return(
            <View style={styles.container}>
                <Text style={styles.text}>
                    Sudoku Solver was created by Sunil V to make entering and solving Sudoku puzzles straightforward.
                </Text>
                <Text style={styles.text}>
                Enter a puzzle, check its clues, and solve it with a backtracking algorithm. Use the editing controls to correct entries, then read the instructions for help getting started.
                </Text>
                <Text 
                style={styles.links}
                onPress={() => Linking.openURL('https://github.com/Sunil-V-Shetty/Sudoku-Mobile-App')}>View the project on GitHub</Text>
                <Text style={styles.text}>More from Sunil V</Text>
                <Text
                    style={styles.links}
                    onPress={() => Linking.openURL('https://github.com/Sunil-V-Shetty')}>GitHub</Text>
                    <Text
                    style={styles.links}
                    onPress={() => Linking.openURL('https://www.linkedin.com/in/sunil-shetty-166395284/')}>LinkedIn</Text>
                <Text style={styles.text}>We encourage you to input a Sudoku and give the solver a try!</Text>
            </View>
        );
    }
}

// CSS styles that are applied to the components on the page
const styles = StyleSheet.create({
    container: {
        flex: 100,
        backgroundColor: '#1b262c',
    },
    text: {
        color: 'white',
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
    },
    header: {
        color: 'white',
        fontSize: 30,
        margin: 10,
        textDecorationLine: 'underline',
    },
    links: {
        fontSize: 20,
        color: 'orange',
        textDecorationLine: 'underline', 
        textAlign: 'center', 
        marginBottom: 10,
    }
});

export default About;
