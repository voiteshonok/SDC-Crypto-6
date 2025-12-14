// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleProxy {
    address public implementation;
    address public admin;

    event Upgraded(address indexed implementation);

    constructor(address _implementation) {
        implementation = _implementation;
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    function upgradeTo(address _implementation) public onlyAdmin {
        implementation = _implementation;
        emit Upgraded(_implementation);
    }

    fallback() external payable {
        address impl = implementation;
        assembly {
            let ptr := mload(0x40)
            calldatacopy(ptr, 0, calldatasize())
            let result := delegatecall(gas(), impl, ptr, calldatasize(), 0, 0)
            returndatacopy(ptr, 0, returndatasize())
            switch result
            case 0 {
                revert(ptr, returndatasize())
            }
            default {
                return(ptr, returndatasize())
            }
        }
    }

    receive() external payable {}
}

